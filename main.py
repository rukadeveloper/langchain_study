import os
import logging
import httpx
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from dotenv import load_dotenv
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser, PydanticOutputParser
from typing import Literal

# Load environment variables
load_dotenv()

# Setup logger
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("fastapi_app")

app = FastAPI(
    title="Langchain AI & Weather API Server",
    description="FastAPI backend for Langchain application and Next.js frontend",
    version="1.0.0",
)

# CORS configuration
# Allows requests from Next.js front-end running on http://localhost:3000
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:3001",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Watsonx Chat Model if environment variables are set
watsonx_api_key = os.getenv("WATSONX_API_KEY")
watsonx_project_id = os.getenv("WATSONX_PROJECT_ID")
watsonx_ai_url = os.getenv("WATSONX_AI_URL")

watson_llm = None
if watsonx_api_key and watsonx_project_id and watsonx_ai_url:
    try:
        from langchain_ibm import ChatWatsonx

        watson_llm = ChatWatsonx(
            model_id="ibm/granite-4-h-small",
            url=watsonx_ai_url,
            api_key=watsonx_api_key,
            project_id=watsonx_project_id,
            max_tokens=2000,
        )
        logger.info("ChatWatsonx initialized successfully.")
    except Exception as e:
        logger.error(f"Failed to initialize ChatWatsonx: {e}")
else:
    logger.warning(
        "Watsonx environment variables are not fully set in .env. LLM requests will use simulated fallback."
    )

# In-memory chat history matching the frontend Message interface
chat_history = [
    {
        "role": "ai",
        "name": "정이 이모",
        "content": "안녕~이서 왔구나^ 모듬은 뭐가 됫고 싶어요?\n낭깐데 뭐가 잇는지 말해주면 떡 먹는 게 좋아졌게요.",
    }
]


class ChatPostRequest(BaseModel):
    message: str


class NewsPostRequest(BaseModel):
    messages: list[str] = Field(min_length=1, max_length=3)


class ReviewRequest(BaseModel):
    product_name: str
    title: str
    content: str
    rating: int = Field(ge=1, le=5)
    source: str = "manual"


class ReviewListRequest(BaseModel):
    reviews: list[ReviewRequest] = Field(min_length=1, max_length=100)


class NewsResult(BaseModel):
    id: str
    category: str
    title: str
    keywords: list[str] = Field(min_length=3, max_length=3)
    elapsedTime: int


class ProductReviewResult(BaseModel):
    sentiment: Literal["긍정", "부정", "중립"] = Field(
        description="긍정, 부정, 중립 중 하나를 선택하세요."
    )
    score: float = Field(
        ge=0,
        le=1,
        description="0에서 1 사이의 값을 가지며, 0.5를 기준으로 긍정/부정을 판단하세요.",
    )
    pros: list[str] = Field(description="긍정적인 점 목록")
    const: list[str] = Field(description="부정적인 점 목록")
    recommend: bool = Field(description="추천여부 T/F")
    reply: list[str] = Field(description="리뷰 별로 판매자 입장의 고객 답변")


@app.get("/")
def read_root():
    return {
        "status": "online",
        "message": "FastAPI server is running successfully.",
        "watsonx_configured": watson_llm is not None,
    }


# Endpoint matching Next.js front-end requirements
@app.get("/chat-list")
def get_chat_list():
    return chat_history


# Endpoint matching Next.js front-end requirements
@app.post("/chat")
async def post_chat(request: ChatPostRequest):
    logger.info(f"Received chat message: {request.message}")
    if not request.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty")

    # 1. Add user message to history
    user_msg = {"role": "me", "name": "정이 조카", "content": request.message}
    chat_history.append(user_msg)

    # 2. Get LLM response or fallback
    if watson_llm:
        try:
            # Simple invocation with the user's latest message
            # For a more advanced context, one could pass the history, but keeping it simple for now
            response = watson_llm.invoke(request.message)
            ai_reply = response.content
        except Exception as e:
            logger.error(f"Error during Langchain/Watsonx invocation: {e}")
            ai_reply = f"[LLM Error: {str(e)}]"
    else:
        # Fallback to simulated response
        ai_reply = f"정이 이모입니다! '{request.message}'라고 하셨네요. 맛있는 음식으로 준비해드릴게요^^"

    # 3. Add AI message to history
    ai_msg = {"role": "ai", "name": "정이 이모", "content": ai_reply}
    chat_history.append(ai_msg)

    return {"status": "success", "user_message": user_msg, "ai_message": ai_msg}


@app.post("/news_parser", summary="news_parser")
async def newsParse(request: NewsPostRequest):
    system_prompt = """
        당신은 뉴스 분석 전문가입니다. 반드시 JSON 형식으로만 응답하세요.
        다른 텍스트 없이 아래 형식으로만 반환하세요.
        키워드는 정확히 3개만
        {{ "title":"기사제목", "date":"작성일자", "keywords": ["관련키워드1", "관련키워드2", "관련키워드3"], "category":"기사카테고리" }}
    """

    template = ChatPromptTemplate.from_messages(
        [("system", system_prompt), ("human", "{article}")]
    )

    chain = template | watson_llm | JsonOutputParser()
    response = chain.batch([{"article": article} for article in request.messages])

    return {"news_list": response}


@app.post("/product_review_analysis", summary="product review analysis")
def productReviewAnalysis(request: ReviewListRequest):
    pydantic_parser = PydanticOutputParser(pydantic_object=ProductReviewResult)
    pydantic_template = ChatPromptTemplate.from_messages(
        [
            (
                "system",
                """\
                당신은 상품 리뷰 분석 전문가입니다.
                리뷰에서 아래 정보를 추출하세요.
                {format_instruction}
            """,
            ),
            ("human", "다음 리뷰를 분석하세요 {review}"),
        ]
    )
    chain = pydantic_template | watson_llm | pydantic_parser

    result = chain.batch([
        {
            "review": f"상품명: {review.product_name}\n제목: {review.title}\n내용: {review.content}\n평점: {review.rating}/5",
            "format_instruction": pydantic_parser.get_format_instructions()
        }
        for review in request.reviews
    ])

    print(result)

    return result

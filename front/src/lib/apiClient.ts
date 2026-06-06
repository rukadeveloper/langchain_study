export default async function apiClient<T>(method: string, endPoint: string, body?: T | null, changeLoading?: (load: boolean) => void) {
    try {
        changeLoading?.(true)
        const response = await fetch(`http://localhost:8000/${endPoint}`, {
            method,
            headers: {
                'Content-Type': "application/json",
            },
            body: body ? JSON.stringify(body) : null,
        })
        const json = await response.json()
        if (!response.ok) {
            console.error(`API 에러 (${response.status}):`, json);
            return null;
        }
        return json
    } catch (error) {
        console.error("API 통신 실패", error);
        return null
    } finally {
        changeLoading?.(false)
    }
}
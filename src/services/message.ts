import api from "./api";

export const getMessage = async (
  message: string,
  sessionId: string | null
): Promise<{ reply: string; sessionId: string }> => {
  const payload: { message: string; sessionId?: string } = { message };

  if (sessionId) {
    payload.sessionId = sessionId;
  }

  const data = await api.post("/api/chat/message", payload);
  return data?.data?.data;
};

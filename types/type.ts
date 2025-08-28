export interface Chatbot {
  clerk_user_id: string;
  created_at: string;
  name: string;
  chatbot_characteristics: ChatbotCharacteristic[];
  chat_sessions: ChatSession[];
  id: number;
}

export interface ChatbotCharacteristic {
  id: number;
  content: string;
  created_at: string;
  chatbot_id: number;
}

export interface Guest {
  id: number;
  created_at: string;
  name: string;
  email: string;
}

export interface ChatSession {
  id: number;
  created_at: string;
  guest_id: Guest;
  messages: Message[];
  chatbot_id: number;
  chatbots: Chatbot;
  guests: Guest;
}

export interface Message {
  id: number;
  content: string;
  created_at: string;
  sender: "ai" | "user";
  chat_session_id: number;
}

export interface GetChatbotByIdResponse {
  chatbots: Chatbot;
}

export interface GetAllChatbots {
  chatbotsList: Chatbot[];
}

export interface GetChatSessionMessagesVariables {
  id: number;
}

export interface GetChatSessionMessagesResponse {
  chat_sessions: ChatSession;
}

export interface MessagesByChatSessionIdResponse {
  chat_sessions: ChatSession;
}

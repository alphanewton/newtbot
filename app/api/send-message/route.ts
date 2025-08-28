import { NextRequest, NextResponse } from "next/server";
import { Chat, GoogleGenAI } from "@google/genai";
import { serverClient } from "@/graphql/apolloClient";
import {
  GetChatbotByIdResponse,
  MessagesByChatSessionIdResponse,
} from "@/types/type";
import {
  GET_CHATBOT_BY_ID,
  GET_MESSAGES_BY_CHAT_SESSION_ID,
} from "@/graphql/queries/queries";
import { INSERT_MESSAGE } from "@/graphql/mutations/mutations";
import ChatbotSessions from "@/components/ChatbotSessions";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(req: NextRequest) {
  const { chat_session_id, chatbot_id, content, name } = await req.json();
  try {
    //1. Fetch chatbot characteristics
    const { data } = await serverClient.query<GetChatbotByIdResponse>({
      query: GET_CHATBOT_BY_ID,
      variables: { id: chatbot_id },
    });

    const chatbot = data?.chatbots;

    if (!chatbot) {
      return NextResponse.json({ error: "Chatbot not found" }, { status: 404 });
    }

    //2. Fetch previous messages
    const { data: messagesData } =
      await serverClient.query<MessagesByChatSessionIdResponse>({
        query: GET_MESSAGES_BY_CHAT_SESSION_ID,
        variables: { id: chat_session_id },
        fetchPolicy: "no-cache",
      });

    const previousMessages = messagesData?.chat_sessions.messages;

    if (!previousMessages) {
      return NextResponse.json(
        { error: "Chatbot messages not found" },
        { status: 404 }
      );
    }

    const formattedPreviousMessages = previousMessages.map((message) => {
      return {
        role: message.sender === "ai" ? "model" : "user",
        parts: [{ text: message.content }],
      };
    });

    //3. Combine charactersistics into a system prompt
    const systemPrompt = `${chatbot.chatbot_characteristics
      .map((c) => c.content)
      .join(", ")}.`;

    const messages = [
      {
        role: "model",
        parts: [
          {
            text: `You are a helpful assistant talking to ${name}. 

IMPORTANT INSTRUCTIONS:
- If a generic question is asked which is not relevant to the key information below, strictly refrain from answering and politely redirect the conversation.
- Use emojis wherever appropriate to make the conversation engaging.
- Stay focused only on topics related to the key information provided.

KEY INFORMATION:
${chatbot.chatbot_characteristics.map((c) => c.content).join(", ")}.

Remember to only answer questions related to the above key information and politely decline to answer off-topic questions.`,
          },
        ],
      },
      ...formattedPreviousMessages,
    ];

    //4. Send the message to Gemini's completions API
    const chat = ai.chats.create({
      model: "gemini-2.5-flash",
      history: messages,
    });

    const aiResponse = await chat.sendMessage({
      message: content,
    });

    if (!aiResponse.text) {
      return NextResponse.json(
        { error: "Failed to generate response from AI" },
        { status: 500 }
      );
    }

    //5. Save the user's message in the database
    await serverClient.mutate({
      mutation: INSERT_MESSAGE,
      variables: {
        chat_session_id,
        sender: "user",
        content,
        created_at: new Date().toISOString(),
      },
    });

    //6. Save the AI's reponse in the database
    const aiMessageResult = await serverClient.mutate({
      mutation: INSERT_MESSAGE,
      variables: {
        chat_session_id,
        sender: "ai",
        content: aiResponse.text,
        created_at: new Date().toISOString(),
      },
    });

    //7. Return the AI's reponse to the client
    return NextResponse.json({
      id: aiResponse.responseId,
      content: aiResponse.text,
    });
  } catch (e) {
    console.error("Error sending message:", e);
    return NextResponse.json({ e }, { status: 500 });
  }
}

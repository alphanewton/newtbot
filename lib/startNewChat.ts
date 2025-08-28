import client from "@/graphql/apolloClient";
import {
  INSERT_CHAT_SESSION,
  INSERT_GUEST,
  INSERT_MESSAGE,
} from "@/graphql/mutations/mutations";

async function startNewChat(name: string, email: string, chatbotId: number) {
  try {
    //1. Create a new guest entry
    const guestResult = await client.mutate<any>({
      mutation: INSERT_GUEST,
      variables: { name, email, created_at: new Date().toISOString() },
    });
    const guestId = guestResult.data.insertGuests.id;

    //2. Create a new chat session
    const chatSessionResult = await client.mutate<any>({
      mutation: INSERT_CHAT_SESSION,
      variables: {
        guest_id: guestId,
        chatbot_id: chatbotId,
        created_at: new Date().toISOString(),
      },
    });
    const chatSessionId = chatSessionResult.data.insertChat_sessions.id;

    //3. Insert initial message
    await client.mutate({
      mutation: INSERT_MESSAGE,
      variables: {
        chat_session_id: chatSessionId,
        sender: "ai",
        content: `Welcome ${name}! How can I help you today? 😄`,
        created_at: new Date().toISOString(),
      },
    });

    console.log("Chat session started successfully!");
    return chatSessionId;
  } catch (e) {
    console.error("Error starting new chat:", e);
  }
}

export default startNewChat;

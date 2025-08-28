import ChatbotSessions from "@/components/ChatbotSessions";
import { serverClient } from "@/graphql/apolloClient";
import { GET_ALL_CHATBOTS } from "@/graphql/queries/queries";
import { Chatbot, GetAllChatbots } from "@/types/type";
import { auth } from "@clerk/nextjs/server";

async function ReviewSessions() {
  const { userId } = await auth();
  if (!userId) return;
  const response = await serverClient.query<GetAllChatbots>({
    query: GET_ALL_CHATBOTS,
  });

  const allChatbots = response?.data?.chatbotsList ?? [];
  const chatbotsByUser = allChatbots.filter(
    (bot) => bot.clerk_user_id === userId
  );

  const sortedChatbotsByUser: Chatbot[] = chatbotsByUser.map((chatbot) => ({
    ...chatbot,
    chat_sessions: [...chatbot.chat_sessions].sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    ),
  }));

  return (
    <div className="flex-1 px-10">
      <h1 className="text-xl lg:text-3xl font-semibold mt-10">Chat Sessions</h1>
      <h2 className="mb-5">
        Review all the chat sessions that the chatbots have had with your
        customers
      </h2>
      <ChatbotSessions chatbots={sortedChatbotsByUser} />
    </div>
  );
}

export default ReviewSessions;

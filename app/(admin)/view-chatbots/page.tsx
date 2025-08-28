import Avatar from "@/components/Avatar";
import { Button } from "@/components/ui/button";
import { serverClient } from "@/graphql/apolloClient";
import { GET_ALL_CHATBOTS } from "@/graphql/queries/queries";
import { Chatbot, GetAllChatbots } from "@/types/type";
import { auth } from "@clerk/nextjs/server";
import Link from "next/link";

export const dynamic = "force-dynamic"; // this page should be dynamic

async function ViewChatbots() {
  const { userId } = await auth();
  if (!userId) return;

  const response = await serverClient.query<GetAllChatbots>({
    query: GET_ALL_CHATBOTS,
  });

  const allChatbots = response?.data?.chatbotsList ?? [];
  const chatbotsByUser = allChatbots.filter(
    (bot) => bot.clerk_user_id === userId
  );

  const sortedChatbotsByUser: Chatbot[] = [...chatbotsByUser].sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  return (
    <div className="flex-1 pb-20 p-10">
      <h1 className="text-xl lg:text-3xl font-semibold mb-5">
        Active Chatbots
      </h1>

      {sortedChatbotsByUser.length === 0 && (
        <div>
          <p>
            You have not created any chatbots yet, click on the button below to
            create one!
          </p>
          <Link href="/create-chatbot">
            <Button className="bg-green-400 text-white p-3 rounded-md mt-5">
              Create Chatbot
            </Button>
          </Link>
        </div>
      )}

      <ul>
        {sortedChatbotsByUser.map((chatbot) => (
          <Link key={chatbot.id} href={`/edit-chatbot/${chatbot.id}`}>
            <li className="relative p-10 border rounded-md max-w-3xl bg-white mt-10">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-4">
                  <Avatar seed={chatbot.name} />
                  <h2 className="text-xl font-bold">{chatbot.name}</h2>
                </div>
                <p className="absolute top-5 right-5 text-sm text-gray-500">
                  Created on:{" "}
                  {new Date(chatbot.created_at).toLocaleDateString()}
                </p>
              </div>

              <hr className="mt-2" />

              <div className="grid grid-cols-2 gap-10 md:gap-5">
                <h3 className="italic">Characteristics:</h3>
                <ul className="text-xs">
                  {!chatbot.chatbot_characteristics.length && (
                    <p>No characteristics added yet.</p>
                  )}

                  {chatbot.chatbot_characteristics.slice(0, 3).map((char) => (
                    <li key={char.id} className="list-disc break-words">
                      {char.content}
                    </li>
                  ))}
                </ul>

                <h3 className="italic">No of Sessions:</h3>
                <p>{chatbot.chat_sessions.length}</p>
              </div>
            </li>
          </Link>
        ))}
      </ul>
    </div>
  );
}

export default ViewChatbots;

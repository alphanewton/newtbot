"use client";
import { Message } from "@/types/type";
import { usePathname } from "next/navigation";
import Avatar from "./Avatar";
import { UserCircle } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useEffect, useRef } from "react";

function Messages({
  messages,
  chatbotName,
}: {
  messages: Message[];
  chatbotName: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const path = usePathname();
  const isReviewsPage = path.includes("review-sessions");

  useEffect(() => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);
  return (
    <div className="flex-1 flex flex-col space-y-10 py-10 overflow-y-auto px-4 bg-white rounded-lg ">
      {messages.map((message) => {
        const isSender = message.sender !== "user";
        return (
          <div
            key={message.id}
            className={`chat ${isSender ? "chat-start" : "chat-end"} relative`}
          >
            {isReviewsPage && (
              <p className="absolute -bottom-5 text-xs text-gray-300">
                sent {new Date(message.created_at).toLocaleDateString()}
              </p>
            )}

            <div className={`chat-image avatar w-10 ${!isSender && "-mr-4"}`}>
              {isSender ? (
                <Avatar
                  seed={chatbotName}
                  className="h-12 w-12 bg-green-100 rounded-full border-2 border-green-400"
                />
              ) : (
                <UserCircle className="bg-green-100 rounded-full" size={40} />
              )}
            </div>

            <div
              className={`chat-bubble  ${
                isSender
                  ? "caht-bubble-primary bg-green-400 text-white"
                  : "chat-bubble-secondary bg-gray-200 text-gray-700"
              }`}
            >
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  ul: ({ node, ...props }) => (
                    <ul
                      className="list-disc list-inside ml-5 mb-5 break-words"
                      {...props}
                    />
                  ),
                  ol: ({ node, ...props }) => (
                    <ol
                      className="list-decimal list-inside break-words"
                      {...props}
                    />
                  ),
                  h1: ({ node, ...props }) => (
                    <h1
                      className="text-2xl font-bold mb-5 break-words"
                      {...props}
                    />
                  ),
                  h2: ({ node, ...props }) => (
                    <h2
                      className="text-xl font-bold mb-5 break-words"
                      {...props}
                    />
                  ),
                  h3: ({ node, ...props }) => (
                    <h3
                      className="text-lg font-bold mb-5 break-words"
                      {...props}
                    />
                  ),
                  table: ({ node, ...props }) => (
                    <table
                      className="table-auto w-full border-separate border-2 rounded-sm border-spacing-4 mb-5 border-white break-words"
                      {...props}
                    />
                  ),
                  th: ({ node, ...props }) => (
                    <th
                      className="text-left underline break-words"
                      {...props}
                    />
                  ),
                  p: ({ node, ...props }) => (
                    <p
                      className={`mb-5 break-words whitesapce-break-spaces ${
                        message.content === "Thinking..." && "animate-pulse"
                      } ${isSender ? "text-white" : "text-gray-700"}`}
                      {...props}
                    />
                  ),
                  a: ({ node, ...props }) => (
                    <a
                      className="font-bold underline break-words hover:text-green-400"
                      target="_blank"
                      rel="noreferrer noopener"
                      {...props}
                    />
                  ),
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
            <div ref={ref} />
          </div>
        );
      })}
    </div>
  );
}

export default Messages;

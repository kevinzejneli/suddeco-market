import React from "react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { MessageCircle, User } from "lucide-react";
import { format, isToday, isYesterday } from "date-fns";

export default function ConversationList({ 
  conversations, 
  activeConversation, 
  onSelectConversation, 
  loading,
  currentUser 
}) {
  const formatTime = (date) => {
    const messageDate = new Date(date);
    if (isToday(messageDate)) {
      return format(messageDate, 'HH:mm');
    } else if (isYesterday(messageDate)) {
      return 'Yesterday';
    } else {
      return format(messageDate, 'MMM d');
    }
  };

  if (loading) {
    return (
      <div className="space-y-2 p-4">
        {Array(6).fill(0).map((_, index) => (
          <div key={index} className="flex items-center gap-3 p-3">
            <Skeleton className="w-10 h-10 rounded-full" />
            <div className="flex-1">
              <Skeleton className="h-4 w-32 mb-1" />
              <Skeleton className="h-3 w-24" />
            </div>
            <Skeleton className="h-3 w-8" />
          </div>
        ))}
      </div>
    );
  }

  if (conversations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <MessageCircle className="w-12 h-12 text-gray-300 mb-3" />
        <h3 className="text-sm font-medium text-gray-900 mb-1">No conversations yet</h3>
        <p className="text-xs text-gray-500">Start a conversation with a professional</p>
      </div>
    );
  }

  return (
    <div className="overflow-y-auto h-full">
      {conversations.map((conversation) => (
        <div
          key={conversation.id}
          onClick={() => onSelectConversation(conversation.id)}
          className={`flex items-center gap-3 p-4 hover:bg-gray-50 cursor-pointer border-b border-gray-100 ${
            activeConversation === conversation.id ? 'bg-orange-50 border-orange-200' : ''
          }`}
        >
          {/* Avatar */}
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
            <User className="w-5 h-5 text-gray-500" />
          </div>
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-sm font-medium text-gray-900 truncate">
                {conversation.participant}
              </h4>
              <span className="text-xs text-gray-500 flex-shrink-0">
                {formatTime(conversation.lastMessage.created_date)}
              </span>
            </div>
            
            {conversation.lastMessage.subject && (
              <p className="text-xs font-medium text-gray-700 mb-1 truncate">
                {conversation.lastMessage.subject}
              </p>
            )}
            
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-600 truncate flex-1">
                {conversation.lastMessage.sender_email === currentUser?.email ? 'You: ' : ''}
                {conversation.lastMessage.content}
              </p>
              
              {conversation.unreadCount > 0 && (
                <Badge 
                  variant="default" 
                  className="ml-2 bg-orange-500 hover:bg-orange-600 text-white text-xs min-w-[20px] h-5 flex items-center justify-center"
                >
                  {conversation.unreadCount}
                </Badge>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
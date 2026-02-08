import React, { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Send, User, Paperclip } from "lucide-react";
import { format } from "date-fns";

export default function MessageThread({ 
  messages, 
  currentUser, 
  conversationId, 
  onSendMessage 
}) {
  const [newMessage, setNewMessage] = useState("");
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!newMessage.trim() || sending || !currentUser) return;
    
    setSending(true);
    
    // Get recipient from the conversation
    const recipient = messages.length > 0 ? 
      (messages[0].sender_email !== currentUser.email ? 
        messages[0].sender_email : messages[0].recipient_email) 
      : '';
    
    try {
      await onSendMessage(newMessage, recipient);
      setNewMessage("");
    } catch (error) {
      console.error('Error sending message:', error);
    }
    
    setSending(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!conversationId) {
    return null;
  }

  return (
    <Card className="h-full flex flex-col">
      {/* Thread Header */}
      <CardHeader className="flex-shrink-0 border-b">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-gray-500" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">
              {messages.length > 0 ? 
                (messages[0].sender_email !== currentUser?.email ? 
                  messages[0].sender_email : messages[0].recipient_email)
                : 'Conversation'
              }
            </h3>
            {messages.length > 0 && messages[0].subject && (
              <p className="text-sm text-gray-600">{messages[0].subject}</p>
            )}
          </div>
        </div>
      </CardHeader>

      {/* Messages */}
      <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map((message) => {
            const isOwnMessage = message.sender_email === currentUser?.email;
            
            return (
              <div
                key={message.id}
                className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    isOwnMessage
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p
                    className={`text-xs mt-1 ${
                      isOwnMessage ? 'text-orange-100' : 'text-gray-500'
                    }`}
                  >
                    {format(new Date(message.created_date), 'MMM d, HH:mm')}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </CardContent>

      {/* Message Input */}
      <div className="flex-shrink-0 border-t p-4">
        <div className="flex gap-3">
          <div className="flex-1">
            <Textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              rows={3}
              className="resize-none"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Button
              variant="outline"
              size="icon"
              className="flex-shrink-0"
            >
              <Paperclip className="w-4 h-4" />
            </Button>
            <Button
              onClick={handleSend}
              disabled={!newMessage.trim() || sending}
              className="bg-orange-500 hover:bg-orange-600 flex-shrink-0"
              size="icon"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
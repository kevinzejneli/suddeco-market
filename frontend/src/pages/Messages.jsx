
import React, { useState, useEffect, useCallback } from "react";
import { Message } from "@/api/entities";
import { User } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  MessageCircle,
  Send,
  Search,
  Plus,
  ArrowLeft,
  Paperclip,
  MoreVertical
} from "lucide-react";
import { format } from "date-fns";

import ConversationList from "../components/messages/ConversationList";
import MessageThread from "../components/messages/MessageThread";
import ComposeMessage from "../components/messages/ComposeMessage";
import ProjectCTA from '../components/shared/ProjectCTA';

export default function MessagesPage() {
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [showCompose, setShowCompose] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const loadCurrentUser = async () => {
    try {
      const user = await User.me();
      setCurrentUser(user);
    } catch (error) {
      console.error('Error loading user:', error);
    }
  };

  const loadConversations = useCallback(async () => {
    try {
      const allMessages = await Message.list('-created_date');

      // Group messages by conversation
      const conversationMap = new Map();

      allMessages.forEach(message => {
        const conversationId = message.conversation_id;
        if (!conversationMap.has(conversationId)) {
          conversationMap.set(conversationId, {
            id: conversationId,
            lastMessage: message,
            unreadCount: message.read ? 0 : 1,
            participant: message.sender_email !== currentUser?.email ?
              message.sender_email : message.recipient_email
          });
        } else {
          const conversation = conversationMap.get(conversationId);
          if (!message.read && message.recipient_email === currentUser?.email) {
            conversation.unreadCount++;
          }
        }
      });

      setConversations(Array.from(conversationMap.values()));
    } catch (error) {
      console.error('Error loading conversations:', error);
    }
    setLoading(false);
  }, [currentUser]);

  const loadMessages = useCallback(async (conversationId) => {
    try {
      const conversationMessages = await Message.filter(
        { conversation_id: conversationId },
        'created_date'
      );
      setMessages(conversationMessages);

      // Mark messages as read
      const unreadMessages = conversationMessages.filter(
        msg => !msg.read && msg.recipient_email === currentUser?.email
      );

      for (const message of unreadMessages) {
        await Message.update(message.id, { read: true });
      }

      loadConversations(); // Refresh conversation list
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  }, [currentUser, loadConversations]);

  useEffect(() => {
    loadCurrentUser();
  }, []);

  useEffect(() => {
    if (currentUser) {
      loadConversations();
    }
  }, [currentUser, loadConversations]);

  useEffect(() => {
    if (activeConversation) {
      loadMessages(activeConversation);
    }
  }, [activeConversation, loadMessages]);

  const sendMessage = async (content, recipientEmail, subject = '') => {
    if (!currentUser) return;

    try {
      const conversationId = activeConversation ||
        `${currentUser.email}_${recipientEmail}_${Date.now()}`;

      await Message.create({
        conversation_id: conversationId,
        sender_email: currentUser.email,
        recipient_email: recipientEmail,
        subject,
        content,
        read: false
      });

      if (activeConversation) {
        loadMessages(activeConversation);
      }
      loadConversations();
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const filteredConversations = conversations.filter(conv =>
    conv.participant.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.lastMessage.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.lastMessage.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Messages</h1>

        <ProjectCTA />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="lg:col-span-4 xl:col-span-3">
            <Card className="h-full flex flex-col">
              <CardHeader className="flex-shrink-0 pb-4">
                <div className="flex items-center justify-between mb-4">
                  <CardTitle className="text-lg">Conversations</CardTitle>
                  <Button
                    size="sm"
                    onClick={() => setShowCompose(true)}
                    className="bg-orange-500 hover:bg-orange-600"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    type="text"
                    placeholder="Search conversations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardHeader>

              <CardContent className="flex-1 overflow-hidden p-0">
                <ConversationList
                  conversations={filteredConversations}
                  activeConversation={activeConversation}
                  onSelectConversation={setActiveConversation}
                  loading={loading}
                  currentUser={currentUser}
                />
              </CardContent>
            </Card>
          </div>

          {/* Message Thread */}
          <div className="lg:col-span-8 xl:col-span-9">
            {activeConversation ? (
              <MessageThread
                messages={messages}
                currentUser={currentUser}
                conversationId={activeConversation}
                onSendMessage={sendMessage}
              />
            ) : (
              <Card className="h-full flex items-center justify-center">
                <CardContent className="text-center">
                  <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Select a conversation
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Choose a conversation from the list or start a new message
                  </p>
                  <Button
                    onClick={() => setShowCompose(true)}
                    className="bg-orange-500 hover:bg-orange-600"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    New Message
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Compose Message Modal */}
      {showCompose && (
        <ComposeMessage
          onClose={() => setShowCompose(false)}
          onSend={sendMessage}
          currentUser={currentUser}
        />
      )}
    </div>
  );
}

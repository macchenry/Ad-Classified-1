import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, ArrowLeft, MoreVertical, Image as ImageIcon } from 'lucide-react';
import { mockConversations, mockMessages, mockUsers } from '../../data/mockData';
import { Conversation, ChatMessage, User } from '../../types';
import { useAuthStore } from '../../store';
import { cn } from '../../utils/utils';

export const MessagesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user: currentUser } = useAuthStore();
  const myUserId = currentUser?.id || 'u1'; // Default to Kwesi if not logged in

  const [conversations, setConversations] = useState<Conversation[]>(mockConversations);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(mockMessages);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // If there's a 'to' param, find or create conversation
    const toUserId = searchParams.get('to');
    if (toUserId) {
      let conv = conversations.find(c => c.participants.includes(myUserId) && c.participants.includes(toUserId));
      if (!conv) {
        // Create temporary local conversation
        const newConv: Conversation = {
          id: `c_new_${Date.now()}`,
          participants: [myUserId, toUserId],
          unreadCount: 0,
          updatedAt: new Date().toISOString(),
        };
        setConversations(prev => [newConv, ...prev]);
        setActiveConversationId(newConv.id);
      } else {
        setActiveConversationId(conv.id);
      }
    } else if (conversations.length > 0 && !activeConversationId) {
       // Only default to first on desktop, but we handle responsive visibility below
       // setActiveConversationId(conversations[0].id);
    }
  }, [searchParams, myUserId]); // removed conversations from dep to avoid loop

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, activeConversationId]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeConversationId) return;

    const newMsg: ChatMessage = {
      id: `m_${Date.now()}`,
      conversationId: activeConversationId,
      senderId: myUserId,
      text: newMessage.trim(),
      createdAt: new Date().toISOString(),
      isRead: true,
    };

    setMessages([...messages, newMsg]);
    setNewMessage('');

    // Update conversation last message
    setConversations(prev => prev.map(c => {
      if (c.id === activeConversationId) {
        return { ...c, lastMessage: newMsg, updatedAt: newMsg.createdAt };
      }
      return c;
    }).sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()));
  };

  const getOtherParticipant = (conv: Conversation): User | undefined => {
    const otherId = conv.participants.find(id => id !== myUserId);
    return mockUsers.find(u => u.id === otherId);
  };

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  const activeConversation = conversations.find(c => c.id === activeConversationId);
  const activeOtherUser = activeConversation ? getOtherParticipant(activeConversation) : null;
  const activeMessages = messages.filter(m => m.conversationId === activeConversationId);

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-140px)] min-h-[500px] flex rounded-xl overflow-hidden bg-white shadow-sm border border-slate-200">
      
      {/* Threads List Sidebar */}
      <div className={cn(
        "w-full md:w-80 flex-shrink-0 border-r border-slate-200 flex flex-col h-full bg-white transition-transform",
        activeConversationId ? "hidden md:flex" : "flex"
      )}>
        <div className="p-4 border-b border-slate-200 bg-slate-50">
          <h1 className="text-xl font-bold text-slate-800">Messages</h1>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {conversations.length === 0 ? (
            <div className="p-8 text-center text-slate-500">
              No messages yet
            </div>
          ) : (
            conversations.map(conv => {
              const otherUser = getOtherParticipant(conv);
              if (!otherUser) return null;
              const isUnread = conv.unreadCount > 0;
              
              return (
                <button
                  key={conv.id}
                  onClick={() => {
                    setActiveConversationId(conv.id);
                    // clear search params
                    setSearchParams({});
                  }}
                  className={cn(
                    "w-full p-4 flex items-start gap-3 border-b border-slate-100 hover:bg-slate-50 transition-colors text-left",
                    activeConversationId === conv.id ? "bg-slate-50" : ""
                  )}
                >
                  <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden flex-shrink-0">
                    {otherUser.avatar ? (
                      <img src={otherUser.avatar} alt={otherUser.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold">
                        {otherUser.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className={cn("text-sm truncate pr-2", isUnread ? "font-bold text-slate-900" : "font-medium text-slate-800")}>
                        {otherUser.name}
                      </h3>
                      {conv.lastMessage && (
                        <span className="text-[11px] text-slate-400 whitespace-nowrap">
                          {formatTime(conv.updatedAt)}
                        </span>
                      )}
                    </div>
                    {conv.lastMessage && (
                      <p className={cn("text-sm truncate", isUnread ? "font-semibold text-slate-800" : "text-slate-500")}>
                        {conv.lastMessage.senderId === myUserId && "You: "}{conv.lastMessage.text}
                      </p>
                    )}
                  </div>
                  {isUnread && (
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-primary flex-shrink-0 mt-2"></div>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Active Chat Window */}
      <div className={cn(
        "flex-1 flex flex-col h-full bg-slate-50 relative",
        !activeConversationId ? "hidden md:flex" : "flex"
      )}>
        {!activeConversationId ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
            <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mb-4">
              <Send size={32} className="text-slate-300 ml-1" />
            </div>
            <p className="text-lg font-medium">Select a conversation</p>
            <p className="text-sm">Choose an existing chat or start a new one</p>
          </div>
        ) : activeOtherUser ? (
          <>
            {/* Chat Header */}
            <div className="h-16 border-b border-slate-200 bg-white flex items-center px-4 justify-between flex-shrink-0">
              <div className="flex items-center gap-3">
                <button 
                  className="md:hidden p-2 -ml-2 text-slate-500 hover:text-slate-800 rounded-full hover:bg-slate-100"
                  onClick={() => setActiveConversationId(null)}
                >
                  <ArrowLeft size={20} />
                </button>
                <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                  {activeOtherUser.avatar ? (
                    <img src={activeOtherUser.avatar} alt={activeOtherUser.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold">
                      {activeOtherUser.name.charAt(0)}
                    </div>
                  )}
                </div>
                <div>
                  <h2 className="font-bold text-slate-800 text-sm leading-tight">{activeOtherUser.name}</h2>
                  <span className="text-xs text-brand-primary font-medium">
                    {activeOtherUser.isOnline ? 'Online' : 'Offline'}
                  </span>
                </div>
              </div>
              <button className="p-2 text-slate-400 hover:text-slate-800 rounded-full hover:bg-slate-100">
                <MoreVertical size={20} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {activeMessages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400">
                  <p>Send a message to start chatting</p>
                  <p className="text-xs mt-1">Never pay in advance for a product.</p>
                </div>
              ) : (
                activeMessages.map((msg, idx) => {
                  const isMine = msg.senderId === myUserId;
                  const showAvatar = !isMine && (idx === 0 || activeMessages[idx - 1].senderId !== msg.senderId);
                  
                  return (
                    <div key={msg.id} className={cn("flex", isMine ? "justify-end" : "justify-start")}>
                      <div className={cn("flex max-w-[75%]", isMine ? "flex-row-reverse" : "flex-row gap-2")}>
                        {showAvatar ? (
                          <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden flex-shrink-0 mt-auto">
                            {activeOtherUser.avatar ? (
                               <img src={activeOtherUser.avatar} alt={activeOtherUser.name} className="w-full h-full object-cover" />
                            ) : null}
                          </div>
                        ) : !isMine && (
                          <div className="w-8 flex-shrink-0" />
                        )}
                        
                        <div className={cn(
                          "px-4 py-2 rounded-2xl relative",
                          isMine 
                            ? "bg-brand-primary text-white rounded-br-sm" 
                            : "bg-white border border-slate-200 text-slate-800 rounded-bl-sm"
                        )}>
                          <p className="text-[15px] whitespace-pre-wrap break-words">{msg.text}</p>
                          <span className={cn(
                            "text-[10px] block text-right mt-1",
                            isMine ? "text-brand-primary-hover" : "text-slate-400"
                          )}>
                            {formatTime(msg.createdAt)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="p-4 bg-white border-t border-slate-200">
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <button type="button" className="p-3 text-slate-400 hover:text-brand-primary rounded-full hover:bg-slate-100 transition-colors">
                  <ImageIcon size={24} />
                </button>
                <div className="flex-1 bg-slate-100 rounded-full flex items-center pr-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message here..."
                    className="w-full bg-transparent border-none focus:ring-0 px-4 py-3 text-slate-800 text-sm"
                  />
                  <button 
                    type="submit"
                    disabled={!newMessage.trim()}
                    className="w-10 h-10 rounded-full bg-brand-primary text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-brand-primary-hover transition-colors flex-shrink-0"
                  >
                    <Send size={18} className="ml-0.5" />
                  </button>
                </div>
              </form>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
};

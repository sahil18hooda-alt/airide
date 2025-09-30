'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';

type Message = {
  text: string;
  sender: 'Rider' | 'Driver';
};

interface ChatProps {
    participant: 'Rider' | 'Driver';
}

export function Chat({ participant }: ChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'Rider', text: 'Hey! Are you nearby?' },
    { sender: 'Driver', text: 'Hi! Yes, I should be there in about 5 minutes.' },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      setMessages([...messages, { text: newMessage, sender: participant }]);
      setNewMessage('');
    }
  };

  return (
    <div className="space-y-4">
        <ScrollArea className="h-48 w-full rounded-md border p-4">
             <div className="space-y-4">
                {messages.map((message, index) => (
                <div
                    key={index}
                    className={`flex ${
                    message.sender === participant ? 'justify-end' : 'justify-start'
                    }`}
                >
                    <div
                    className={`max-w-[75%] rounded-lg px-3 py-2 text-sm ${
                        message.sender === participant
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}
                    >
                    {message.text}
                    </div>
                </div>
                ))}
            </div>
        </ScrollArea>
        <form onSubmit={handleSendMessage} className="flex w-full items-center space-x-2">
            <Input
            type="text"
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            />
            <Button type="submit" size="icon">
                <Send className="h-4 w-4" />
            </Button>
      </form>
    </div>
  );
}

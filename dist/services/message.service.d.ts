import { AuthUserPayload } from '../types/index.js';
export declare class MessageService {
    static listThreads(user: AuthUserPayload): Promise<{
        id: number;
        participant1Id: number;
        participant2Id: number;
        otherUser: {
            id: number;
            name: string;
            email: string;
            role: import(".prisma/client").$Enums.UserRole;
            avatarUrl: string | null;
        } | null;
        subject: string | null;
        lastMessage: string;
        lastMessageAt: Date;
        unreadCount: number;
    }[]>;
    static getThreadMessages(threadId: number): Promise<({
        sender: {
            id: number;
            name: string;
            role: import(".prisma/client").$Enums.UserRole;
            avatarUrl: string | null;
        };
    } & {
        createdAt: Date;
        id: number;
        content: string;
        threadId: number;
        attachmentUrls: string | null;
        senderId: number;
        isRead: boolean;
    })[]>;
    static getMessagesByContact(contactId: number, user: AuthUserPayload): Promise<{
        threadId: null;
        messages: never[];
    } | {
        threadId: number;
        messages: ({
            sender: {
                id: number;
                name: string;
                role: import(".prisma/client").$Enums.UserRole;
                avatarUrl: string | null;
            };
        } & {
            createdAt: Date;
            id: number;
            content: string;
            threadId: number;
            attachmentUrls: string | null;
            senderId: number;
            isRead: boolean;
        })[];
    }>;
    static sendMessage(data: any, sender: AuthUserPayload): Promise<{
        sender: {
            id: number;
            name: string;
            role: import(".prisma/client").$Enums.UserRole;
            avatarUrl: string | null;
        };
    } & {
        createdAt: Date;
        id: number;
        content: string;
        threadId: number;
        attachmentUrls: string | null;
        senderId: number;
        isRead: boolean;
    }>;
    static markThreadRead(threadId: number, user: AuthUserPayload): Promise<import(".prisma/client").Prisma.BatchPayload>;
}

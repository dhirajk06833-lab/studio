import { PlaceHolderImages } from './placeholder-images';

export type User = {
  id: string;
  name: string;
  age: number;
  bio: string;
  interests: string[];
  profilePicture: string;
};

export type Message = {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
};

export type Chat = {
  id: string;
  participantIds: string[];
  messages: Message[];
};

const findImage = (id: string) => PlaceHolderImages.find(p => p.id === id)?.imageUrl || '';

export const users: User[] = [
  { id: 'currentUser', name: 'Alex Doe', age: 28, bio: 'Software engineer who loves hiking and photography. Looking for someone to share adventures with.', interests: ['Hiking', 'Photography', 'Sci-fi Movies', 'Cooking'], profilePicture: findImage('currentUser') },
  { id: 'user1', name: 'Jessica Smith', age: 26, bio: 'Graphic designer with a passion for art, music, and travel. Let\'s explore the world together.', interests: ['Art', 'Indie Music', 'Traveling', 'Yoga'], profilePicture: findImage('user1') },
  { id: 'user2', name: 'Mike Johnson', age: 31, bio: 'Fitness enthusiast and dog lover. I enjoy outdoor activities and trying new restaurants.', interests: ['Fitness', 'Dogs', 'Outdoors', 'Foodie'], profilePicture: findImage('user2') },
  { id: 'user3', name: 'Sarah Chen', age: 29, bio: 'A bookworm and a coffee addict. My perfect weekend is a good book and a cup of coffee.', interests: ['Reading', 'Coffee', 'Museums', 'Cats'], profilePicture: findImage('user3') },
  { id: 'user4', name: 'David Lee', age: 27, bio: 'Musician and aspiring chef. I love creating things, whether it\'s music or a delicious meal.', interests: ['Guitar', 'Cooking', 'Live Music', 'Baking'], profilePicture: findImage('user4') },
  { id: 'user5', name: 'Emily White', age: 25, bio: 'Loves board games, fantasy novels, and long walks on the beach. Geek and proud.', interests: ['Board Games', 'Fantasy', 'Beach', 'Video Games'], profilePicture: findImage('user5') },
  { id: 'user6', name: 'Chris Green', age: 33, bio: 'Entrepreneur and traveler. I\'m always planning my next trip.', interests: ['Startups', 'Traveling', 'Sailing', 'Wine'], profilePicture: findImage('user6') },
];

export const chats: Chat[] = [
  {
    id: 'chat1',
    participantIds: ['currentUser', 'user1'],
    messages: [
      { id: 'msg1', senderId: 'user1', text: 'Hey! I saw you like photography. I love it too!', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2) },
      { id: 'msg2', senderId: 'currentUser', text: 'Hi Jessica! Yeah, it\'s a huge passion of mine. What kind of photos do you take?', timestamp: new Date(Date.now() - 1000 * 60 * 55) },
      { id: 'msg3', senderId: 'user1', text: 'Mostly landscapes and street photography. You?', timestamp: new Date(Date.now() - 1000 * 60 * 50) },
    ]
  },
  {
    id: 'chat2',
    participantIds: ['currentUser', 'user2'],
    messages: [
      { id: 'msg4', senderId: 'user2', text: 'That\'s a cute dog in your picture!', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24) },
      { id: 'msg5', senderId: 'currentUser', text: 'Thanks! He\'s a handful but I love him.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 23) },
    ]
  },
];

export const getCurrentUser = () => users.find(u => u.id === 'currentUser');
export const getUserById = (id: string) => users.find(u => u.id === id);
export const getChatById = (id: string) => chats.find(c => c.id === id);
export const getChatsForUser = (userId: string) => chats.filter(c => c.participantIds.includes(userId));

import bcrypt from 'bcryptjs';

export interface IUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'user' | 'admin' | 'authority';
  avatar?: string;
  isVerified: boolean;
  verificationToken?: string;
  resetPasswordToken?: string;
  resetPasswordExpire?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// In-memory user storage (replace with database later if needed)
export const users: Map<string, IUser> = new Map();

// Helper functions
export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

export const matchPassword = async (enteredPassword: string, userPassword: string): Promise<boolean> => {
  return bcrypt.compare(enteredPassword, userPassword);
};

export const createUser = async (userData: Omit<IUser, 'id' | 'createdAt' | 'updatedAt'>): Promise<IUser> => {
  const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
  const user: IUser = {
    ...userData,
    id,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  users.set(id, user);
  return user;
};

export const findUserByEmail = (email: string): IUser | undefined => {
  return Array.from(users.values()).find(user => user.email === email);
};

export const findUserById = (id: string): IUser | undefined => {
  return users.get(id);
};

export const updateUser = (id: string, updates: Partial<IUser>): IUser | undefined => {
  const user = users.get(id);
  if (!user) return undefined;
  
  const updatedUser = { ...user, ...updates, updatedAt: new Date() };
  users.set(id, updatedUser);
  return updatedUser;
};

export const deleteUser = (id: string): boolean => {
  return users.delete(id);
};

export const getAllUsers = (): IUser[] => {
  return Array.from(users.values());
};


import { Professional, Project, DesignImage, Message, Review, ShowcaseProject, ProjectRoom, Elements, Lead, auth, getAuthToken } from './client';

export { Professional, Project, DesignImage, Message, Review, ShowcaseProject, ProjectRoom, Elements, Lead, auth, getAuthToken };

// Auth SDK - matches the expected User.me() pattern
export const User = {
  me: () => auth.me(),
  login: (email, password) => auth.login(email, password),
  register: (userData) => auth.register(userData),
  updateProfile: (data) => auth.updateProfile(data),
  changePassword: (currentPassword, newPassword) => auth.changePassword(currentPassword, newPassword),
  logout: () => auth.logout(),
};

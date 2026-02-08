const API_BASE_URL = 'http://localhost:3001/api';

// Get auth token from localStorage
const getAuthToken = () => localStorage.getItem('auth_token');

// File upload integration
export const UploadFile = async ({ file }) => {
  const formData = new FormData();
  formData.append('file', file);

  const headers = {};
  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: 'POST',
    headers,
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Failed to upload file');
  }

  return response.json();
};

// Multiple files upload
export const UploadMultipleFiles = async ({ files }) => {
  const formData = new FormData();
  files.forEach(file => formData.append('files', file));

  const headers = {};
  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}/upload/multiple`, {
    method: 'POST',
    headers,
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Failed to upload files');
  }

  return response.json();
};

// Placeholder integrations - implement as needed
export const Core = {
  UploadFile,
  UploadMultipleFiles,
};

export const InvokeLLM = async (params) => {
  console.warn('InvokeLLM not implemented - connect to your LLM service');
  return { result: 'LLM integration not configured' };
};

export const SendEmail = async (params) => {
  console.warn('SendEmail not implemented - connect to your email service');
  return { success: true, message: 'Email integration not configured' };
};

export const GenerateImage = async (params) => {
  console.warn('GenerateImage not implemented - connect to your image generation service');
  return { image_url: null };
};

export const ExtractDataFromUploadedFile = async (params) => {
  console.warn('ExtractDataFromUploadedFile not implemented');
  return { data: null };
};

export const CreateFileSignedUrl = async (params) => {
  console.warn('CreateFileSignedUrl not implemented');
  return { signed_url: params.file_url };
};

export const UploadPrivateFile = async (params) => {
  // Use regular upload for now
  return UploadFile(params);
};

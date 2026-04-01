const getAssetUrl = (value) => {
  if (!value) {
    return '/project-placeholder.svg';
  }

  if (value.startsWith('data:image/')) {
    return value;
  }

  if (value.startsWith('http://') || value.startsWith('https://')) {
    return value;
  }

  if (value.startsWith('/uploads/')) {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
    const serverBaseUrl = apiBaseUrl.replace(/\/api\/?$/, '');
    return `${serverBaseUrl}${value}`;
  }

  if (value.startsWith('uploads/')) {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
    const serverBaseUrl = apiBaseUrl.replace(/\/api\/?$/, '');
    return `${serverBaseUrl}/${value}`;
  }

  if (value.includes('\\uploads\\')) {
    const normalizedValue = value.replace(/\\/g, '/');
    const uploadPath = normalizedValue.substring(normalizedValue.indexOf('/uploads/'));
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
    const serverBaseUrl = apiBaseUrl.replace(/\/api\/?$/, '');
    return `${serverBaseUrl}${uploadPath}`;
  }

  return value;
};

export default getAssetUrl;

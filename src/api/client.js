const BASE_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, '') || '';

function buildUrl(path, params) {
  const url = new URL(BASE_URL + path, window.location.origin);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.set(key, String(value));
      }
    });
  }
  return url.toString();
}

async function apiRequest({ path, method = 'GET', body, token, params }) {
  const url = buildUrl(path, params);
  const init = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };
  if (token) {
    init.headers.Authorization = `Bearer ${token}`;
  }
  if (body) {
    init.body = JSON.stringify(body);
  }

  const response = await fetch(url, init);
  const text = await response.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch (error) {
    throw new Error('Unable to parse JSON response');
  }

  if (!response.ok) {
    throw new Error(json?.error || json?.message || `Request failed: ${response.status}`);
  }
  return json;
}

export const loginAdmin = (body) => apiRequest({ path: '/api/admin/login', method: 'POST', body });
export const loginCaptain = (body) => apiRequest({ path: '/api/captain/login', method: 'POST', body });
export const fetchPublicMenu = () => apiRequest({ path: '/api/menu/bella-vista/1/1' });
export const createOrder = (body) => apiRequest({ path: '/api/orders', method: 'POST', body });

export const fetchAdminMenus = (token) => apiRequest({ path: '/api/menus', token });
export const createAdminMenu = (body, token) => apiRequest({ path: '/api/menus', method: 'POST', body, token });
export const deleteAdminMenu = (id, token) => apiRequest({ path: `/api/menus/${id}`, method: 'DELETE', token });
export const fetchMenuCategories = (menuId, token) => apiRequest({ path: `/api/menus/${menuId}/categories`, token });
export const createMenuCategory = (menuId, body, token) => apiRequest({ path: `/api/menus/${menuId}/categories`, method: 'POST', body, token });
export const deleteMenuCategory = (categoryId, token) => apiRequest({ path: `/api/menus/categories/${categoryId}`, method: 'DELETE', token });
export const fetchCategoryItems = (categoryId, token) => apiRequest({ path: `/api/menus/categories/${categoryId}/items`, token });
export const createCategoryItem = (categoryId, body, token) => apiRequest({ path: `/api/menus/categories/${categoryId}/items`, method: 'POST', body, token });
export const deleteCategoryItem = (itemId, token) => apiRequest({ path: `/api/menus/items/${itemId}`, method: 'DELETE', token });
export const toggleCategoryItem = (itemId, token) => apiRequest({ path: `/api/menus/items/${itemId}/toggle`, method: 'PATCH', token });
export const updateCategoryItem = (itemId, body, token) => apiRequest({ path: `/api/menus/items/${itemId}`, method: 'PUT', body, token });

export const fetchAnalyticsOrders = (token) => apiRequest({ path: '/api/analytics/orders', token });
export const fetchAnalyticsCancellations = (token) => apiRequest({ path: '/api/analytics/cancellations', token });
export const fetchAnalyticsMenuPerformance = (token) => apiRequest({ path: '/api/analytics/menu-performance', token });
export const fetchAnalyticsCaptainPerformance = (token) => apiRequest({ path: '/api/analytics/captain-performance', token });

export const fetchCaptainOrders = (locationId, status, token) => apiRequest({ path: '/api/orders', params: { location_id: locationId, status }, token });
export const acceptCaptainOrder = (orderId, estimatedMinutes, token) => apiRequest({ path: `/api/orders/${orderId}/accept`, method: 'PATCH', body: { estimated_minutes: estimatedMinutes }, token });

//kind of like page object model where you re-use api endpoints (aka routes) in your tests, 
// and if it changes you can edit this in one place rather than in every test
export const ROUTES = {
  pet: {
    base: '/v2/pet',
    findByStatus: '/v2/pet/findByStatus',
    findByTags: '/v2/pet/findByTags',
    byId: (id: number) => `/v2/pet/${id}`,
    uploadImage: (id: number) => `/v2/pet/${id}/uploadImage`,
  },
  store: {
    inventory: '/v2/store/inventory',
    order: '/v2/store/order',
    orderById: (id: number) => `/v2/store/order/${id}`,
  },
  user: {
    base: '/v2/user',
    byUsername: (username: string) => `/v2/user/${username}`,
    createWithList: '/v2/user/createWithList',
    createWithArray: '/v2/user/createWithArray',
    login: '/v2/user/login',
    logout: '/v2/user/logout',
  },
};

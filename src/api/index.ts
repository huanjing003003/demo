import { http } from '@/utils/http'

// 用户相关接口
export interface User {
  id: number
  username: string
  email: string
  avatar?: string
  createdAt: string
}

export interface LoginParams {
  username: string
  password: string
}

export interface RegisterParams {
  username: string
  email: string
  password: string
}

export const userApi = {
  // 用户登录
  login: (params: LoginParams) => {
    return http.post<{ token: string; user: User }>('/auth/login', params)
  },
  
  // 用户注册
  register: (params: RegisterParams) => {
    return http.post<{ message: string }>('/auth/register', params)
  },
  
  // 获取用户信息
  getUserInfo: () => {
    return http.get<User>('/user/profile')
  },
  
  // 更新用户信息
  updateUserInfo: (params: Partial<User>) => {
    return http.put<User>('/user/profile', params)
  },
  
  // 获取用户列表
  getUserList: (params: { page: number; size: number; keyword?: string }) => {
    return http.get<{ list: User[]; total: number }>('/users', { params })
  },
}

// 示例数据接口
export interface Post {
  id: number
  title: string
  content: string
  author: string
  createdAt: string
}

export const postApi = {
  // 获取文章列表
  getPostList: (params: { page: number; size: number }) => {
    return http.get<{ list: Post[]; total: number }>('/posts', { params })
  },
  
  // 获取文章详情
  getPostDetail: (id: number) => {
    return http.get<Post>(`/posts/${id}`)
  },
  
  // 创建文章
  createPost: (params: Omit<Post, 'id' | 'createdAt'>) => {
    return http.post<Post>('/posts', params)
  },
  
  // 更新文章
  updatePost: (id: number, params: Partial<Post>) => {
    return http.put<Post>(`/posts/${id}`, params)
  },
  
  // 删除文章
  deletePost: (id: number) => {
    return http.delete(`/posts/${id}`)
  },
}
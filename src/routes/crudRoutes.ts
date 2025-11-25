import Dashboard from "../components/Dashboard.vue"
import PostCreate from "../components/PostCreate.vue"
import PostDetail from "../components/PostDetail.vue"
import NotFound from "../components/NotFound.vue"
export default [
    {
        path: '/dashboard',
        name: 'Dashboard',
        component: Dashboard,
        meta: {requiresAuth:true}
    },
    {
        path: '/post/create',
        name: 'PostCreate',
        component: PostCreate,
        meta: {requiresAuth:true}
    },
    {
        path: '/post/:id',
        name: 'PostDetail',
        component: PostDetail,
        meta: {requiresAuth:true}
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: NotFound
    }
]
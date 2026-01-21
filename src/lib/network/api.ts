import axios from "axios";
import { CookieProvider } from "../shared/cookies";
import { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";
import { RequestCookies } from "next/dist/compiled/@edge-runtime/cookies";

const refreshAccess = async (cookies: CookieProvider | ReadonlyRequestCookies | RequestCookies) => {

    try {
        const result = await axios.post(`/api/apps/auth/token/refresh/`, {
            refresh: cookies.get("Refresh")?.value
        });
        cookies.set("Authorization", result.data.access);
        return Promise.resolve(result.data.access);
    } catch (e: any) {
        if (e?.response?.status === 401) {
            location.href = "/logout"

        }
        return Promise.reject(e);
    }
}


const api = (cookies: CookieProvider | ReadonlyRequestCookies | RequestCookies) => {
    var baseHost = '';
    const hostname = cookies.get('hostname');
    if (hostname) {
        baseHost = `https://api${hostname.value}`;
    }

    // console.log("BaseHost : ", baseHost);
    const axios_instance = axios.create({
        baseURL: `${baseHost}/api/apps`
    })

    axios_instance.interceptors.request.use(config => {
        const access_token = cookies.get('Authorization');
        if (access_token != null) {
            config.headers['Authorization'] = `Bearer ${access_token.value}`;
        }
        return config;
    }, error => {
        return error;
    })


    axios_instance.interceptors.response.use(result => {
        return result;
    }, async error => {
        // console.log(error)
        try {
            if (error.response.status === 401) {
                const access = await refreshAccess(cookies);
                const config = error.config;
                config.headers = {
                    ...config.headers,
                    'Authorization': `Bearer ${access}`
                }
                const result = await axios.request(config);
                return Promise.resolve(result);
            }
        } catch (e) {

        }
        return Promise.reject(error);
    });

    return axios_instance;
}


export default api;
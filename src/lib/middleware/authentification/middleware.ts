import api from "@/lib/network/api";
import { NextRequest } from "next/server";

const authentificationMiddleware = async (request: NextRequest) => {
    try {
        
        const authorization = request.cookies.get('Authorization'); 
        //console.log("Middleware Autorization :", authorization);
        if(authorization === undefined){ 
            return undefined;
        } 
        const result = await api(request.cookies).get("/auth/details/");
        // if(result.data === undefined) return undefined;
        // console.log("Tu es autorisé ", result.data)
        return authorization;
    } catch (e) {
        console.log(e);
        // console.log("Pas autorisé")
        return undefined;
    }
}



export default authentificationMiddleware;
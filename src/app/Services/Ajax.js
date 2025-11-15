import axios from "axios";

const BASEURL ="http://localhost:3030"

export class Ajax{
    static sendGetReq (url){
        return axios.get(BASEURL+url)
    }
    static sendPostReq (url,data){ // means url ==> /std/login ,| data => input values ex: uid: vamshi password: vamshi;
        return axios.post(BASEURL+url,data) // means BASEURL+url =>http://localhost:3030+/std/login  | data => input values;
    }
    static sendPutReq (url,data){
        return axios.put(BASEURL+url,data)
    }
    static sendDeleteReq (url,data){
        return axios.delete(BASEURL+url,data)
    }
}

// i am usig class for all function work for same cause  so that all functions keep in single entity
// every function call you use only class name easy way
export interface ProductDetails{
    id:number,
    image:string,
    name:string,
    price:number
    imageName:string
}

export interface PropCards{
    props:ProductDetails,
    priority?: boolean
}
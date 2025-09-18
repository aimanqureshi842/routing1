export interface Iusers{
    userId: number,
    userName:string,
    userRole: 'admin'|'candidate',
    image: string,
    description: string
}
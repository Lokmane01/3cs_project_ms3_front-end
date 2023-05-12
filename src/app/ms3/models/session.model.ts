export interface ISession{
    _id?: string,
    group_id: string,
    course_id: string,
    course_name?: string,
    classroom_id:string,
    teacher_id: string,
    teacher_name?: string,
    type: string,
    day: number,
    start_time: string,
    end_time: string
}
export class Session implements ISession{
    _id?: string
    group_id!: string
    course_id!: string
    course_name?: string
    classroom_id!:string
    teacher_id!: string
    teacher_name?: string
    type!: string
    day!: number
    start_time!: string
    end_time!: string
}

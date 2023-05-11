export interface IAbsence{
    _id?: string,
    session_id: string,
    student_id: string,
    status: number,
    date: string,
}
export class Absence implements IAbsence{
    _id?: string
    session_id!: string
    student_id!: string
    status!: number
    date!: string
}

interface IError {
    code: number;
    message: string;
}

const success = (data: any) => {
    return {
        success: true,
        code: 200,
        message: 'success',
        data
    }
}

const error = (error: IError) => {
    const { code, message } = error
    return {
        success: false,
        code,
        message
    }
}

export default {
    success,
    error
}

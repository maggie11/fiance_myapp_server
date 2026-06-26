import { create, update, list } from '../models/pettyCash.model'
import { RegExp, _ } from '../config/db'
import { allList as allUserList } from '../models/user.model'
import { allList as allProjectList } from '../models/project.model';
import { ICheckPettyCashParams, ICreatePettyCashParams, IPettyCashListParams, ISubmitPettyCashLincenseParams, IUpdatePettyCashParams } from '../types/pettyCash.type';

export class PettyCashService {
    async createPettyCash(context: any, params: ICreatePettyCashParams) {
        return await create({
            ...params,
            userId: context.user._id
        }) 
    }

    async updatePettyCash(context: any, params: IUpdatePettyCashParams) {
        const { _id, ...rest } = params
        return await update({
            _id,
            status: { $in: [0, 3] }
        }, {
            ...rest,
            status: 0,
        })
    }

    async deletePettyCash(context: any, params: { _id: string }) {
        const { _id } = params
        return await update({
            _id,
            status: { $in: [0, 3] },
            deleteStatus: 0
        }, {
            deleteStatus: 1
        })
    }

    async submitPettyCash(context: any, params: { _id: string }) {
        const { _id } = params
        return await update({
            _id,
            status: 0,
        }, { status: 1 })
    }

    async pettyCashList(context: any, params: IPettyCashListParams) {
        const { current, pageSize, type, trueName, status, projectName, projectId, isSend } = params
        const search: any = {}
        if (trueName) {
            const list = await allUserList({ trueName: new RegExp({ regexp: trueName, options: 'i' }) })
            search.userId = { $in: list?.map(v => v._id) || [] }
        }
        if (projectName) {
            const list = await allProjectList({ name: new RegExp({ regexp: projectName, options: 'i' }) })
            search.projectId = { $in: list?.map(v => v._id) || [] }
        }
        return await list(current, pageSize, {
            type: type ? +type : undefined,
            isSend: isSend ? +isSend : undefined,
            status: status ? +status : (projectId ? undefined : { $in: [1, 2, 3] }),
            projectId,
            ...search,
        })
    }

    async checkPettyCash(context: any, params: ICheckPettyCashParams) {
        const { _id, isPass = 1, ...rest } = params
        return await update({
            _id,
            status: 1,
        }, {
            ...rest,
            status: isPass === 0 ? 3 : 2,
            checkUserId: context.user._id
        })
    }

    async submitPettyCashLincense(context: any, params: ISubmitPettyCashLincenseParams) {
        const { _id, lincense, paid } = params
        return await update({
            _id,
            status: 2,
            isSend: 0
        }, {
            lincense,
            paid,
            isSend: 1,
            sendTime: new Date().getTime(),
        })
    }
}
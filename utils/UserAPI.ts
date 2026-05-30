import { APIRequestContext } from '@playwright/test';

export class UserAPI {

    constructor(private request: APIRequestContext) {}

    async createUser(payload: any) {

        return await this.request.post(
            '/users',
            {
                data: payload
            }
        );
    }
}
import cloudbase from '@cloudbase/node-sdk'

export const app = cloudbase.init({
    env: 'test-3gk6g8cl87181350'
});

export const db = app.database();

export const { RegExp } = db

export const _ = db.command;
export const $ = _.aggregate
import cloudbase from '@cloudbase/node-sdk'

export const app = cloudbase.init({
    env: 'fiance-d7ggu2r6o5674023d'
});

export const db = app.database();

export const { RegExp } = db

export const _ = db.command;
export const $ = _.aggregate
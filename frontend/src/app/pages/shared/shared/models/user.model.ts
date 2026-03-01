
export class User {
    constructor(
      public id: any,
      public email: string,
      public role: 'superAdmin' | 'Commercial',
      public password : string,
      public hasToChangePassword: boolean,
    ){}
  }
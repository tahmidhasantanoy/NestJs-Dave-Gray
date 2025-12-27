import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  private users = [
    {
      id: 1,
      name: 'Tanoy Rahman',
      role: 'Admin',
      email: 'tanoy.rahman@example.com',
    },
    {
      id: 2,
      name: 'Ayesha Khan',
      role: 'Manager',
      email: 'ayesha.khan@example.com',
    },
    {
      id: 3,
      name: 'Rafiul Islam',
      role: 'Developer',
      email: 'rafiul.islam@example.com',
    },
    {
      id: 4,
      name: 'Nusrat Jahan',
      role: 'Support',
      email: 'nusrat.jahan@example.com',
    },
    {
      id: 5,
      name: 'Imran Hossain',
      role: 'Developer',
      email: 'imran.hossain@example.com',
    },
    {
      id: 6,
      name: 'Sadia Akter',
      role: 'QA Engineer',
      email: 'sadia.akter@example.com',
    },
    {
      id: 7,
      name: 'Fahim Ahmed',
      role: 'DevOps',
      email: 'fahim.ahmed@example.com',
    },
    {
      id: 8,
      name: 'Mehedi Hasan',
      role: 'Designer',
      email: 'mehedi.hasan@example.com',
    },
    {
      id: 9,
      name: 'Rumana Islam',
      role: 'HR',
      email: 'rumana.islam@example.com',
    },
    {
      id: 10,
      name: 'Sabbir Rahman',
      role: 'Developer',
      email: 'sabbir.rahman@example.com',
    },
    {
      id: 11,
      name: 'Nayeem Chowdhury',
      role: 'Product Manager',
      email: 'nayeem.chowdhury@example.com',
    },
    {
      id: 12,
      name: 'Sharmin Sultana',
      role: 'Business Analyst',
      email: 'sharmin.sultana@example.com',
    },
    {
      id: 13,
      name: 'Tareq Mahmud',
      role: 'Support',
      email: 'tareq.mahmud@example.com',
    },
    {
      id: 14,
      name: 'Jannatul Ferdous',
      role: 'Marketing',
      email: 'jannatul.ferdous@example.com',
    },
    {
      id: 15,
      name: 'Arif Uddin',
      role: 'Developer',
      email: 'arif.uddin@example.com',
    },
    {
      id: 16,
      name: 'Mim Akter',
      role: 'Content Writer',
      email: 'mim.akter@example.com',
    },
    {
      id: 17,
      name: 'Hasan Mahmud',
      role: 'Finance',
      email: 'hasan.mahmud@example.com',
    },
    {
      id: 18,
      name: 'Farzana Yeasmin',
      role: 'Operations',
      email: 'farzana.yeasmin@example.com',
    },
    {
      id: 19,
      name: 'Riad Hossain',
      role: 'Security Analyst',
      email: 'riad.hossain@example.com',
    },
    {
      id: 20,
      name: 'Samira Anwar',
      role: 'Customer Success',
      email: 'samira.anwar@example.com',
    },
  ];

  createUser(user: {
    name: string;
    age: number;
    nationality: string;
    email: string;
  }) {}
  findAllUsers(role?: string) {
    if (role) return this.users.filter((user) => user.role == role);

    return this.users;
  }

  findOne(id?: number) {
    return this.users.find((user) => user.id == id);
  }

  updateOne(
    id: number,
    updateInfo: {
      name?: string;
      age?: number;
      nationality?: string;
      email?: string;
    },
  ) {
    const isExist = this.users.some((user) => user.id == id);
    if (!isExist) return "'User not found'";

    this.users = this.users.map((user) =>
      user.id == id ? { ...user, ...updateInfo } : user,
    );

    return this.findOne(id);
  }
  deleteUser(id: number) {
    const isExist = this.findOne(id);

    if (!isExist) return 'User nor exist';
    return (this.users = this.users.filter((user) => user.id !== id));
  }
}

import { Icon } from '@chakra-ui/react';
import { common } from '@/config/translations/common';
import { MdPerson, MdDashboard, MdHelpOutline, MdDns } from 'react-icons/md';
import { SidebarItemInfo } from '@/utils/router';

const items: SidebarItemInfo[] = [
  {
    name: <common.T text="dashboard" />,
    path: '/user/home',
    icon: <Icon as={MdDashboard} />,
  },
  {
    name: 'How to Use',
    path: '/user/guide',
    icon: <Icon as={MdHelpOutline} />,
  },
  {
    name: 'Servers',
    path: '/user/servers',
    icon: <Icon as={MdDns} />,
  },
  {
    name: <common.T text="profile" />,
    path: '/user/profile',
    icon: <Icon as={MdPerson} />,
  },
];

export default items;
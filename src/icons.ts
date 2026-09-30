import { addIcon } from '@iconify/vue'
import tiktok from '@iconify-icons/simple-icons/tiktok'
import addCircle from '@iconify-icons/solar/add-circle-linear'
import arrowDown from '@iconify-icons/solar/alt-arrow-down-linear'
import arrowUp from '@iconify-icons/solar/alt-arrow-up-linear'
import bag from '@iconify-icons/solar/bag-2-linear'
import bell from '@iconify-icons/solar/bell-linear'
import box from '@iconify-icons/solar/box-linear'
import card from '@iconify-icons/solar/card-linear'
import chart from '@iconify-icons/solar/chart-2-linear'
import chartSquare from '@iconify-icons/solar/chart-square-linear'
import chat from '@iconify-icons/solar/chat-round-dots-linear'
import check from '@iconify-icons/solar/check-circle-bold'
import danger from '@iconify-icons/solar/danger-triangle-bold'
import document from '@iconify-icons/solar/document-text-linear'
import download from '@iconify-icons/solar/download-square-linear'
import hamburger from '@iconify-icons/solar/hamburger-menu-linear'
import headphones from '@iconify-icons/solar/headphones-round-linear'
import magic from '@iconify-icons/solar/magic-stick-3-bold'
import magnifer from '@iconify-icons/solar/magnifer-linear'
import questionBold from '@iconify-icons/solar/question-circle-bold'
import question from '@iconify-icons/solar/question-circle-linear'
import settings from '@iconify-icons/solar/settings-linear'
import shopBold from '@iconify-icons/solar/shop-bold'
import shop from '@iconify-icons/solar/shop-linear'
import user from '@iconify-icons/solar/user-rounded-linear'
import users from '@iconify-icons/solar/users-group-rounded-linear'
import verified from '@iconify-icons/solar/verified-check-bold'
import wallet from '@iconify-icons/solar/wallet-linear'
import widget from '@iconify-icons/solar/widget-2-linear'
import publishBag from '@iconify-icons/solar/bag-4-bold-duotone'
import publishVideo from '@iconify-icons/solar/videocamera-record-bold-duotone'
import publishGallery from '@iconify-icons/solar/gallery-bold-duotone'
import publishBox from '@iconify-icons/solar/box-bold-duotone'

const icons = {
  'solar:bag-4-bold-duotone': publishBag,
  'solar:videocamera-record-bold-duotone': publishVideo,
  'solar:gallery-bold-duotone': publishGallery,
  'solar:box-bold-duotone': publishBox,
  'simple-icons:tiktok': tiktok,
  'solar:add-circle-linear': addCircle,
  'solar:alt-arrow-down-linear': arrowDown,
  'solar:alt-arrow-up-linear': arrowUp,
  'solar:bag-2-linear': bag,
  'solar:bell-linear': bell,
  'solar:box-linear': box,
  'solar:card-linear': card,
  'solar:chart-2-linear': chart,
  'solar:chart-square-linear': chartSquare,
  'solar:chat-round-dots-linear': chat,
  'solar:check-circle-bold': check,
  'solar:danger-triangle-bold': danger,
  'solar:document-text-linear': document,
  'solar:download-square-linear': download,
  'solar:hamburger-menu-linear': hamburger,
  'solar:headphones-round-linear': headphones,
  'solar:magic-stick-3-bold': magic,
  'solar:magnifer-linear': magnifer,
  'solar:question-circle-bold': questionBold,
  'solar:question-circle-linear': question,
  'solar:settings-linear': settings,
  'solar:shop-bold': shopBold,
  'solar:shop-linear': shop,
  'solar:user-rounded-linear': user,
  'solar:users-group-rounded-linear': users,
  'solar:verified-check-bold': verified,
  'solar:wallet-linear': wallet,
  'solar:widget-2-linear': widget,
}
Object.entries(icons).forEach(([name, icon]) => addIcon(name, icon))

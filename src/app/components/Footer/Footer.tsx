import { CopyrightOutlined } from '@ant-design/icons'
import Telegram from './Icons/Telegram'
import Github from './Icons/Github'


export default function Footer () {
  return (
    <>
    <div>
      <CopyrightOutlined />
      2025 Fake-Store. Все права защищены
    </div>
    <div>
      <Telegram />
      <Github />
    </div>
    </>
  )
}
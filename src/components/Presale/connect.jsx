import { createAppKit } from '@reown/appkit/react'
import { EthersAdapter } from '@reown/appkit-adapter-ethers'
import { bsc } from '@reown/appkit/networks'

const projectId = '1c867000ccd35fb8cf30c6dd124a4606';

const networks = [bsc];

const metadata = {
  name: 'Aeruxx Presale',
  description: 'Aeruxx Presale',
  url: 'https://aeruxx.com/presale',
  icons: ['https://assets.reown.com/reown-profile-pic.png']
}

createAppKit({
  adapters: [new EthersAdapter()],
  networks,
  metadata,
  projectId,
  defaultOpen: false,
  features: {
    analytics: true 
  }
})

export default createAppKit;
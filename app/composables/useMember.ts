export const demoLoginStorageKey = 'petpet-remember-demo'

const demoProfile = {
  name: 'Joanne',
  email: 'cycample@gmail.com',
  phone: '0912-345-789',
  gender: '女',
  address: '高雄市鹽埕區七賢三路123號',
}

export function useMember() {
  const isSignedIn = useState('member-signed-in', () => false)
  const profile = useState('member-profile', () => ({ ...demoProfile }))
  const { reservations } = useBooking()

  function signOut() {
    isSignedIn.value = false
    profile.value = { ...demoProfile }
    reservations.value = []
    return navigateTo('/login')
  }

  return { isSignedIn, profile, signOut }
}

import React from 'react'
import { UserPlus, UserMinus, Check } from 'lucide-react'
import { useSubscriptions } from '../../../hooks/useSubscriptions'
import { useAuthStore } from '../../../store/authStore'
import { Button } from '../Button/Button'

interface SubscribeButtonProps {
  authorId: string
  authorName?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'primary' | 'outline' | 'ghost'
  fullWidth?: boolean
}

export const SubscribeButton: React.FC<SubscribeButtonProps> = ({
  authorId,
  authorName,
  size = 'md',
  variant,
  fullWidth = false,
}) => {
  const { user } = useAuthStore()
  const { isSubscribed, toggleSubscription } = useSubscriptions()

  const subscribed = isSubscribed(authorId)

  // Не показываем кнопку на своём профиле
  if (user?.id === authorId) {
    return null
  }

  const handleClick = () => {
    toggleSubscription(authorId, authorName)
  }

  return (
    <Button
      variant={variant || (subscribed ? 'outline' : 'primary')}
      size={size}
      onClick={handleClick}
      fullWidth={fullWidth}
      leftIcon={
        subscribed ? (
          <Check className="w-4 h-4" />
        ) : (
          <UserPlus className="w-4 h-4" />
        )
      }
    >
      {subscribed ? 'Вы подписаны' : 'Подписаться'}
    </Button>
  )
}
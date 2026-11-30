'use client';

import { Button, InputGroup } from '@heroui/react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { LuEye, LuEyeOff } from 'react-icons/lu';

export default function PasswordInput() {
  const t = useTranslations('auth');
  const [isVisible, setIsVisible] = useState(false);

  return (
    <InputGroup className="h-11">
      <InputGroup.Input
        type={isVisible ? 'text' : 'password'}
        className="text-base"
      />
      <InputGroup.Suffix className="pe-1">
        <Button
          isIconOnly
          size="sm"
          variant="ghost"
          aria-label={isVisible ? t('hidePassword') : t('showPassword')}
          onPress={() => setIsVisible((v) => !v)}
        >
          {isVisible ? (
            <LuEye className="size-4" />
          ) : (
            <LuEyeOff className="size-4" />
          )}
        </Button>
      </InputGroup.Suffix>
    </InputGroup>
  );
}

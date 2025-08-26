'use client'

import { Flex, Spinner } from '@radix-ui/themes';

export const Loader = () => {
  return (
    <Flex
      justify="center"
      align="center"
      className="absolute inset-0 z-1 bg-white/70 rounded-lg"
    >
      <Spinner size="3" />
    </Flex>
  );
};

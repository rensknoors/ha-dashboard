import { useEntity } from '@hakit/core';
import { useEffect } from 'react';

import { setTvDelay } from './partyClock';

/** Keeps the countdown in step with the TV delay set in Home Assistant. */
export const useTvDelay = () => {
  const delay = useEntity('input_number.nye_tv_delay', {
    returnNullIfNotFound: true,
  });

  useEffect(() => setTvDelay(Number(delay?.state ?? 0)), [delay?.state]);
};

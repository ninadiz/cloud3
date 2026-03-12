import { ComponentPropsWithRef, ElementType } from 'react';

export type PolymorphicProps<E extends ElementType, P = object> = P &
  Omit<ComponentPropsWithRef<E>, keyof P> & {
    as?: E;
  };

export type PolymorphicRef<E extends ElementType> =
  ComponentPropsWithRef<E>['ref'];

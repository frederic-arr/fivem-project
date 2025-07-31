import {
  isObservable,
  observable,
  Observable,
  Observer,
} from "@trpc/server/observable";
import { nanoid } from "nanoid/non-secure";

export function run(fn: () => void): void {
  fn();
}

export async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const PUBSUB = Symbol("com.rpcore.fivem.trpc.pubsub");

export type PubSubObservable<T> = Observable<T, unknown> & {
  id: string;
  [PUBSUB]: true;
};

export class PubSub<T> {
  private observers = new Set<Observer<T, unknown>>();
  public readonly id = nanoid();

  subscribe(): PubSubObservable<T> {
    const o = observable<T>((observer) => {
      this.observers.add(observer);

      return () => {
        this.observers.delete(observer);
      };
    });

    let _o = o as PubSubObservable<T>;
    _o.id = this.id;
    _o[PUBSUB] = true;
    return _o;
  }

  publish(data: T) {
    for (const observer of this.observers) {
      observer.next(data);
    }
  }

  clear() {
    this.observers.clear();
  }
}

export function isPubSub(obj: unknown): obj is PubSubObservable<unknown> {
  if (!isObservable(obj)) return false;

  // @ts-expect-error
  return obj[PUBSUB] === true;
}

export abstract class ValueObject<T> {
  constructor(public readonly value: T) {}

  equals(other: ValueObject<T>): boolean {
    return this.constructor === other.constructor && this.value === other.value;
  }
}

export class GeoDataError extends Error {
  constructor(
    message: string,
    readonly causeCode?: string,
  ) {
    super(message);
    this.name = 'GeoDataError';
  }
}


interface CheckServiceUseCase {
  execute( url: string ): Promise<boolean>;
}

export type successCallback = ( () => void ) | undefined;
export type ErrorCallback = (( error: string ) => void) | undefined;

export class CheckService implements CheckServiceUseCase {
  constructor(
    private readonly SuccessCallback: successCallback,
    private readonly ErrorCallback: ErrorCallback
  ) {}

  async execute( url: string ): Promise<boolean> {
    try {
      const req = await fetch( url );
      if( !req.ok ) {
        throw new Error(` ${url} is not ok `);
      }
      this.SuccessCallback && this.SuccessCallback();
      return true;
    } catch ( error ) {
      const errorMessage = ` ${url} is not ok: ${error} `
      this.ErrorCallback && this.ErrorCallback( errorMessage );
      return false;
    }
  }
}
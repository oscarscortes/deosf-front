export class ProveedorModel {
  constructor(
    public id?: number,
    public nombre?: string,
    public telefono?: number,
    public calle?: string,
    public numero?: number,
    public colonia?: string,
    public codigoPostal?: number,
    public estado?: string
  ) {
  }
}

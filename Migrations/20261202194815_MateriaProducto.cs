using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Productos.Migrations
{
    /// <inheritdoc />
    public partial class MateriaProducto : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "ProductoId",
                table: "Materiales",
                type: "int",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "MaterialesProductos",
                columns: table => new
                {
                    MaterialProductoId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    MaterialId = table.Column<int>(type: "int", nullable: false),
                    ProductoId = table.Column<int>(type: "int", nullable: false),
                    Cantidad = table.Column<int>(type: "int", nullable: false),
                    PrecioCostoUnitario = table.Column<decimal>(type: "decimal(18,2)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MaterialesProductos", x => x.MaterialProductoId);
                    table.ForeignKey(
                        name: "FK_MaterialesProductos_Materiales_MaterialId",
                        column: x => x.MaterialId,
                        principalTable: "Materiales",
                        principalColumn: "MaterialId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_MaterialesProductos_Productos_ProductoId",
                        column: x => x.ProductoId,
                        principalTable: "Productos",
                        principalColumn: "ProductoId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Materiales_ProductoId",
                table: "Materiales",
                column: "ProductoId");

            migrationBuilder.CreateIndex(
                name: "IX_MaterialesProductos_MaterialId",
                table: "MaterialesProductos",
                column: "MaterialId");

            migrationBuilder.CreateIndex(
                name: "IX_MaterialesProductos_ProductoId",
                table: "MaterialesProductos",
                column: "ProductoId");

            migrationBuilder.AddForeignKey(
                name: "FK_Materiales_Productos_ProductoId",
                table: "Materiales",
                column: "ProductoId",
                principalTable: "Productos",
                principalColumn: "ProductoId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Materiales_Productos_ProductoId",
                table: "Materiales");

            migrationBuilder.DropTable(
                name: "MaterialesProductos");

            migrationBuilder.DropIndex(
                name: "IX_Materiales_ProductoId",
                table: "Materiales");

            migrationBuilder.DropColumn(
                name: "ProductoId",
                table: "Materiales");
        }
    }
}

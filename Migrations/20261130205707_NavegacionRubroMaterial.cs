using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Productos.Migrations
{
    /// <inheritdoc />
    public partial class NavegacionRubroMaterial : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateIndex(
                name: "IX_Materiales_RubroId",
                table: "Materiales",
                column: "RubroId");

            migrationBuilder.AddForeignKey(
                name: "FK_Materiales_Rubros_RubroId",
                table: "Materiales",
                column: "RubroId",
                principalTable: "Rubros",
                principalColumn: "RubroId",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Materiales_Rubros_RubroId",
                table: "Materiales");

            migrationBuilder.DropIndex(
                name: "IX_Materiales_RubroId",
                table: "Materiales");
        }
    }
}

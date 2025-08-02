export class JsonTableControl {
  private container!: HTMLDivElement;
  private context: any;

  public init(context: any, notifyOutputChanged: () => void, state: any, container: HTMLDivElement): void {
    this.context = context;
    this.container = container;
    this.loadData();
  }

  public updateView(context: any): void {
    this.context = context;
    this.loadData();
  }

  public getOutputs(): any {
    return {};
  }

  public destroy(): void {
    // No cleanup required
  }

  private loadData(): void {
    const apiUrl = this.context?.parameters?.apiUrl?.raw;
    if (!apiUrl) {
      this.container.innerText = "No API URL provided.";
      return;
    }

    fetch(apiUrl)
      .then(resp => resp.json())
      .then(data => this.renderTable(data))
      .catch(err => {
        this.container.innerText = `Error: ${err}`;
      });
  }

  private renderTable(data: any): void {
    if (!Array.isArray(data) || data.length === 0) {
      this.container.innerText = "No data returned.";
      return;
    }

    const table = document.createElement("table");
    table.style.width = "100%";
    table.style.borderCollapse = "collapse";

    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");
    const keys = Object.keys(data[0]);
    keys.forEach(key => {
      const th = document.createElement("th");
      th.textContent = key;
      th.style.border = "1px solid #ccc";
      th.style.padding = "4px";
      headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");
    data.forEach((item: any) => {
      const row = document.createElement("tr");
      keys.forEach(key => {
        const td = document.createElement("td");
        const cell = item[key];
        td.textContent = cell !== undefined && cell !== null ? String(cell) : "";
        td.style.border = "1px solid #ccc";
        td.style.padding = "4px";
        row.appendChild(td);
      });
      tbody.appendChild(row);
    });
    table.appendChild(tbody);

    this.container.innerHTML = "";
    this.container.appendChild(table);
  }
}

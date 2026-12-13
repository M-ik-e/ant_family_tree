// Simple binary tree data for the family
const familyData = {
  name: "А.И.", // Антонов Иван
  title: "Иван Валентинович (род. 14.12.1953)",
  left: {
    name: "А.А.",
    title: "Анисимова Марина (род. 01.06.1957)",
    left: {
      name: "М.И.",
      title: "Антонова Мария (род. 14.10.1978)",
      left: { name: "Т.Д.", title: "Тихомир Дмитриевич (род. 17.01.2008)" },
      right: { name: "Р.Д.", title: "Рада Дмитриевна (род. 05.05.2010)" }
    },
    right: { name: "М.И.", title: "Михаил Иванович (род. 21.12.1987)" }
  },
  right: { name: "Т.А.", title: "Тамара Александровна (род. 03.09.1958)" }
};

const width = 800;
const height = 600;

const svg = d3.select('#tree-container').append('svg')
  .attr('width', '100%')
  .attr('height', height)
  .attr('viewBox', `0 0 ${width} ${height}`);

const root = d3.hierarchy(familyData);
const treeLayout = d3.tree().size([height - 100, width - 200]);
treeLayout(root);

const tooltip = d3.select('body').append('div').attr('class', 'tooltip').style('display', 'none');

svg.selectAll('path.link')
  .data(root.links())
  .enter()
  .append('path')
  .attr('class', 'link')
  .attr('d', d3.linkHorizontal().x(d => d.y).y(d => d.x))
  .attr('stroke', '#555')
  .attr('fill', 'none');

const node = svg.selectAll('g.node')
  .data(root.descendants())
  .enter()
  .append('g')
  .attr('class', 'node')
  .attr('transform', d => `translate(${d.y},${d.x})`);

node.append('circle').attr('r', 20).attr('fill', '#69b3a2');
node.append('text').attr('dy', 5).attr('x', 0).attr('text-anchor', 'middle').text(d => d.data.name);

node.on('mouseover', function(event, d) {
  tooltip.style('display', 'block')
    .html(`<strong>${d.data.name}</strong><br>${d.data.title}`)
    .style('left', event.pageX + 15 + 'px')
    .style('top', event.pageY + 15 + 'px');
}).on('mouseout', () => tooltip.style('display', 'none'));

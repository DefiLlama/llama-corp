# Llama Corp

Built with NextJS

## Development

```bash
pnpm install
pnpm dev
```

## Update data

- To update job openings, use `/data/careers.js`
- To update projects, use `/data/projects.js`
- To update team, use `/data/team.js`

and deploy the project

## Deployment

```bash
docker build -t llama-corp .
docker run -p 8080:80 llama-corp
```

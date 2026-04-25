import asyncio
import httpx
import logging

logging.basicConfig(level=logging.INFO)

async def test_github():
    async with httpx.AsyncClient() as client:
        # Intentionally missing User-Agent to see if it fails like I suspect
        response = await client.get("https://api.github.com/user")
        logging.info("in test_github : "+str(response.status_code))
        logging.info("in test_github : "+str(response.json()))

asyncio.run(test_github())
